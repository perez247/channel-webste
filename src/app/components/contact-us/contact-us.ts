import { Component, computed, inject, OnInit, signal } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
// Import Firestore related modules from @angular/fire/firestore
import { Firestore, collection, addDoc } from '@angular/fire/firestore';

@Component({
  selector: 'app-contact-us',
  imports: [ReactiveFormsModule],
  templateUrl: './contact-us.html',
  styleUrl: './contact-us.scss',
})
export class ContactUs implements OnInit {
  hello = 'hello@channelclinic.com';
  hmo = 'hmo@channelclnic.com';
  old = 'channelclinic@gmail.com';

  contactForm = signal<FormGroup>({} as any);
  submitted = false;
  successMessage: string | null = null;
  errorMessage: string | null = null;
  // Inject Firestore service
  constructor(private fb: FormBuilder, private firestore: Firestore) {}
  ngOnInit(): void {
    this.contactForm.set(
      this.fb.group({
        name: ['', [Validators.required, Validators.minLength(3)]],
        email: ['', [Validators.required, Validators.email]],
        message: ['', [Validators.required, Validators.minLength(10)]],
      })
    );
  }

  async onSubmit(): Promise<void> {
    this.submitted = true;
    this.successMessage = null;
    this.errorMessage = null;

    if (this.contactForm()?.invalid) {
      return;
    }

    const formData = this.contactForm()?.value;

    try {
      // Reference to the 'contactSubmissions' collection
      const submissionsCollection = collection(
        this.firestore,
        'contactSubmissions'
      );

      console.log(formData, submissionsCollection);
      // Add a new document to the collection
      const docRef = await addDoc(submissionsCollection, {
        name: formData.name,
        email: formData.email,
        message: formData.message,
        timestamp: new Date(), // Store a server timestamp
      });
      console.log('Document written with ID: ', docRef.id);
      this.successMessage = 'Your message has been sent successfully!';
      this.contactForm()?.reset();
      this.submitted = false;
    } catch (e) {
      this.errorMessage =
        'There was an error sending your message. Please try again later.';
      console.error('Error adding document: ', e);
    } finally {
      this.submitted = false;

      this.successMessage = null;
      this.errorMessage = null;
    }
  }
}
