import { getChatGPTUser } from "../../chatgpt-auth";
import { getDb } from "../../../db";
import { progress } from "../../../db/schema";
import { eq } from "drizzle-orm";
export async function GET() {
 const user = await getChatGPTUser();
 if (!user) return Response.json({error:"Entre com sua conta para carregar o progresso."},{status:401});
 const rows = await getDb().select().from(progress).where(eq(progress.userId,user.userId));
 return Response.json(rows.length ? JSON.parse(rows[0].payload) : null, {headers:{"Cache-Control":"no-store"}});
}
export async function PUT(request: Request) {
 const user = await getChatGPTUser();
 if (!user) return Response.json({error:"Entre com sua conta para salvar."},{status:401});
 if (request.headers.get("origin") !== new URL(request.url).origin) return Response.json({error:"Origem inválida"},{status:403});
 const body = await request.text();
 if (body.length > 200000) return Response.json({error:"Anotações muito extensas"},{status:413});
 let data;
 try { data=JSON.parse(body); } catch { return Response.json({error:"Dados inválidos"},{status:400}); }
 if (!data || typeof data !== "object" || Array.isArray(data) || !data.items || typeof data.items !== "object" || Array.isArray(data.items) || !Array.isArray(data.history) || data.history.length>500) return Response.json({error:"Formato inválido"},{status:400});
 for (const [id,item] of Object.entries(data.items)) {
 const v=item as any;
 if (!/^([1-9]|[12][0-9]|3[01])$/.test(id) || !v || !["pending","doing","done","review"].includes(v.status) || typeof v.notes!=="string" || v.notes.length>12000) return Response.json({error:"Registro inválido"},{status:400});
 }
 const payload=JSON.stringify(data);
 await getDb().insert(progress).values({userId:user.userId,payload}).onConflictDoUpdate({target:progress.userId,set:{payload}});
 return Response.json({saved:true});
}
