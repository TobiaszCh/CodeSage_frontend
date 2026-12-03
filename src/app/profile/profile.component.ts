import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { NavbarService, UserProfile } from '../navbar/navbar.service';
import { ContactMessage, ProfileService } from './profile.service';
import { FormGroupDirective } from '@angular/forms';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  userProfile: UserProfile = { username: '' };
  isLoadingProfile = true;
  activeSection = 'profile';
  emailNotifications = true;
  sendContactPending = false;
  contactForm = new FormGroup({
    firstName: new FormControl('', { nonNullable: true, validators: Validators.required }),
    lastName: new FormControl('', { nonNullable: true, validators: Validators.required }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email]
    }),
    subject: new FormControl('', { nonNullable: true, validators: Validators.required }),
    topic: new FormControl('', { nonNullable: true, validators: Validators.required })
  });

  public constructor(
    private navbarService: NavbarService,
    private profileService: ProfileService,
    private toastr: ToastrService
  ) {
  }

  public ngOnInit(): void {
    this.navbarService.getUserProfile().subscribe({
      next: (profile) => {
        this.userProfile = profile;
        this.isLoadingProfile = false;
      },
      error: () => this.isLoadingProfile = false
    });
  }

  public get roleLabel(): string {
    switch (this.userProfile.role) {
      case 'DEMO':
        return 'Wersja demo';
      case 'USER':
        return 'Użytkownik';
      case 'ADMIN':
        return 'Administrator';
      default:
        return 'Brak danych';
    }
  }

  public selectSection(section: string): void {
    this.activeSection = section;
  }

  public saveChanges(): void {
    this.showSuccess('Ustawienia zostały zapisane.');
  }

  public sendContact(formDirective: FormGroupDirective): void {
    if (this.contactForm.invalid || this.sendContactPending) {
      return;
    }
    const contactMessage: ContactMessage = this.contactForm.getRawValue();
    this.sendContactPending = true;
    this.profileService.sendContact(contactMessage).subscribe({
      next: () => {
        formDirective.resetForm();
        this.showSuccess('Wiadomość została wysłana.');
        this.sendContactPending = false;
      },
      error: (error) => {
        this.showError(error.error?.message || 'Nie udało się wysłać wiadomości.');
        this.sendContactPending = false;
      }
    });
  }

  public showSuccess(messageToToastr: string) {
    this.toastr.success(messageToToastr, "Sukces!");
  }

  public showError(messageToToastr: string) {
    this.toastr.error(messageToToastr, "Błąd!");
  }

}
