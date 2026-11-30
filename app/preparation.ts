export const preparation = `Pré-requisitos
Java 21, Maven e IntelliJ. Confira o JDK usado pelo Maven com mvn -v.

Crie uma pasta tarefas-api e abra o pom.xml no IntelliJ.
Cada trecho dos desafios indica em qual classe deve ser incluído.
Os desafios 01 a 03 podem ser executados como Java puro.
A partir do 04, use a estrutura Maven abaixo.

pom.xml
<project xmlns="http://maven.apache.org/POM/4.0.0" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
 xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
 <modelVersion>4.0.0</modelVersion>
 <parent><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-parent</artifactId><version>3.5.16</version><relativePath/></parent>
 <groupId>com.pedro</groupId><artifactId>tarefas-api</artifactId><version>0.0.1-SNAPSHOT</version>
 <properties><java.version>21</java.version></properties>
 <dependencies>
  <dependency><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-web</artifactId></dependency>
 </dependencies>
 <build><plugins><plugin><groupId>org.springframework.boot</groupId><artifactId>spring-boot-maven-plugin</artifactId></plugin></plugins></build>
</project>

src/main/java/com/pedro/tarefas/TarefasApplication.java
package com.pedro.tarefas;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
@SpringBootApplication
public class TarefasApplication {
 public static void main(String[] args) { SpringApplication.run(TarefasApplication.class,args); }
}

src/main/java/com/pedro/tarefas/dto/TarefaResponse.java
package com.pedro.tarefas.dto;
public record TarefaResponse(Long id, String titulo, boolean concluida) {
 public TarefaResponse {
  if (titulo == null || titulo.isBlank()) throw new IllegalArgumentException("Título obrigatório");
  titulo=titulo.strip();
  if (titulo.length()>100) throw new IllegalArgumentException("Máximo de 100 caracteres");
 }
 public TarefaResponse concluir() { return new TarefaResponse(id,titulo,true); }
}

A partir do desafio 06 — serviço em memória
src/main/java/com/pedro/tarefas/service/TarefaService.java
package com.pedro.tarefas.service;
import com.pedro.tarefas.dto.TarefaResponse;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ConcurrentMap;
import java.util.concurrent.atomic.AtomicLong;
import org.springframework.stereotype.Service;
@Service
public class TarefaService {
 private final ConcurrentMap<Long,TarefaResponse> tarefas=new ConcurrentHashMap<>();
 private final AtomicLong sequencia=new AtomicLong(2);
 public TarefaService() {
  tarefas.put(1L,new TarefaResponse(1L,"Estudar Spring Boot",false));
  tarefas.put(2L,new TarefaResponse(2L,"Praticar Java",true));
 }
 public TarefaResponse criar(String titulo) {
  var tarefa=new TarefaResponse(sequencia.incrementAndGet(),titulo,false);
  tarefas.put(tarefa.id(),tarefa);
  return tarefa;
 }
 public Optional<TarefaResponse> buscarPorId(Long id) { return Optional.ofNullable(tarefas.get(id)); }
}

Controller do desafio 06 — acrescente o método POST do exercício
src/main/java/com/pedro/tarefas/controller/TarefaController.java
package com.pedro.tarefas.controller;
import com.pedro.tarefas.dto.*;
import com.pedro.tarefas.service.TarefaService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
@RestController
@RequestMapping("/tarefas")
public class TarefaController {
 private final TarefaService service;
 public TarefaController(TarefaService service) { this.service=service; }
 @GetMapping("/exemplo")
 public ResponseEntity<TarefaResponse> exemplo() { return ResponseEntity.of(service.buscarPorId(1L)); }
 @GetMapping("/{id}")
 public ResponseEntity<TarefaResponse> buscar(@PathVariable("id") Long id) { return ResponseEntity.of(service.buscarPorId(id)); }
}

Dependências adicionais — inclua dentro de <dependencies>
Desafio 10:
<dependency><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-data-jpa</artifactId></dependency>
<dependency><groupId>com.h2database</groupId><artifactId>h2</artifactId><scope>runtime</scope></dependency>

Desafio 16:
<dependency><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-validation</artifactId></dependency>

Desafio 20:
<dependency><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-test</artifactId><scope>test</scope></dependency>

Desafio 26:
<dependency><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-security</artifactId></dependency>

Desafio 29:
<dependency><groupId>org.springframework.security</groupId><artifactId>spring-security-test</artifactId><scope>test</scope></dependency>

Configuração do desafio 10 — src/main/resources/application.properties
spring.datasource.url=jdbc:h2:mem:tarefas
spring.jpa.hibernate.ddl-auto=create-drop

Comandos
mvn compile
mvn spring-boot:run
mvn test

Na migração JPA (10–15), complete a substituição dos métodos do mapa antes de iniciar o controller completo.
As soluções de métodos são inseridas nas classes existentes, com os imports indicados.
Nos testes, mantenha os imports de MockMvc, builders e assertions do desafio 23.
Após ativar Security, acrescente @WithMockUser e .with(csrf()) aos testes de escrita anteriores.
`;
