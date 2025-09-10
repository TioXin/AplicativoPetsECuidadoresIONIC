import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CuidadorService, Cuidador } from 'src/app/services/cuidador';
import { LoadingController, ToastController } from '@ionic/angular';

@Component({
  selector: 'app-cuidador-detail',
  templateUrl: './cuidador-detail.page.html',
  styleUrls: ['./cuidador-detail.page.scss'],
  standalone: false,
})
export class CuidadorDetailPage implements OnInit {

  cuidador: Cuidador = {
    nome: '',
    telefone: '',
    email: '',
    experiencia: '',
    disponibilidade: ''
  };

  cuidadorId: string | null = null;
  ehItemNovo = true;

  constructor(
    private route: ActivatedRoute,
    private cuidadorService: CuidadorService,
    private router: Router,
    private loadingController: LoadingController,
    private toastController: ToastController
  ) {}

  ngOnInit() {
    this.cuidadorId = this.route.snapshot.paramMap.get('id');

    if (this.cuidadorId) {
      this.ehItemNovo = false;
      this.loadCuidador();
    }
  }

  async loadCuidador() {
    const loading = await this.loadingController.create({
      message: 'Carregando cuidador...'
    });
    await loading.present();

    this.cuidadorService.getCuidador(this.cuidadorId!).subscribe(res => {
      loading.dismiss();

      if (res) {
        this.cuidador = res;
      } else {
        this.presentToast('Cuidador não encontrado!', 'danger');
        this.router.navigateByUrl('/home');
      }
    }, err => {
      loading.dismiss();
      this.presentToast('Erro ao carregar cuidador.', 'danger');
      this.router.navigateByUrl('/home');
    });
  }

  async saveCuidador() {
    const loading = await this.loadingController.create({
      message: 'Salvando cuidador...'
    });
    await loading.present();

    if (this.ehItemNovo) {
      this.cuidadorService.addCuidador(this.cuidador).then(() => {
        loading.dismiss();
        this.presentToast('Cuidador adicionado com sucesso!', 'success');
        this.router.navigateByUrl('/cuidadores'); 
      }, err => {
        loading.dismiss();
        this.presentToast('Erro ao adicionar cuidador.', 'danger');
      });
    } else {
      this.cuidadorService.updateCuidador(this.cuidador).then(() => {
        loading.dismiss();
        this.presentToast('Cuidador atualizado com sucesso!', 'success');
        this.router.navigateByUrl('/cuidadores');
      }, err => {
        loading.dismiss();
        this.presentToast('Erro ao atualizar cuidador.', 'danger');
      });
    }
  }

  async presentToast(message: string, color: string = 'primary') {
    const toast = await this.toastController.create({
      message,
      duration: 2000,
      color
    });
    toast.present();
  }
}
