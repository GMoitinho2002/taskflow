import {Component, inject} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';
import {HttpClient, provideHttpClient} from '@angular/common/http';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';

type Item={id:number,title:string,description?:string,priority:string,status:string,dueDate?:string};
@Component({selector:'app-root',standalone:true,imports:[CommonModule,FormsModule],template:`
<main class="container"><h1>TaskFlow</h1><p>Organize suas tarefas e prioridades.</p>
<section class="card row"><input [(ngModel)]="title" placeholder="Nova tarefa"><select [(ngModel)]="priority"><option>Low</option><option>Medium</option><option>High</option></select><button (click)="add()">Adicionar</button></section>
<section *ngFor="let task of tasks" class="card row"><div style="flex:1" [class.done]="task.status==='Completed'"><b>{{task.title}}</b><p>{{task.priority}} · {{task.status}}</p></div><button (click)="complete(task)">Concluir</button><button (click)="remove(task.id)">Excluir</button></section></main>`})
class App{private http=inject(HttpClient);tasks:Item[]=[];title='';priority='Medium';constructor(){this.load()}load(){this.http.get<Item[]>('http://localhost:5001/api/tasks').subscribe(x=>this.tasks=x)}add(){if(!this.title.trim())return;this.http.post('http://localhost:5001/api/tasks',{title:this.title,priority:this.priority,status:'Pending'}).subscribe(()=>{this.title='';this.load()})}complete(t:Item){this.http.put(`http://localhost:5001/api/tasks/${t.id}`,{...t,status:'Completed'}).subscribe(()=>this.load())}remove(id:number){this.http.delete(`http://localhost:5001/api/tasks/${id}`).subscribe(()=>this.load())}}
bootstrapApplication(App,{providers:[provideHttpClient()]});

