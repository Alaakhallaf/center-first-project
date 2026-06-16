import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ShowProfileService } from '../../core/services/showprofile.service';
import { IstudentProfile } from '../../core/interfaces/istudentprofile';

@Component({
  selector: 'app-student-profile',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './student-profile.component.html',
})
export class StudentProfileComponent implements OnInit {
  profileForm!: FormGroup;
  studentData!: IstudentProfile;
  isLoading = true;

  constructor(
    private fb: FormBuilder, 
    private showProfileService: ShowProfileService,
    @Inject(PLATFORM_ID) private platformId: Object // Inject platformId
  ) {}

  ngOnInit() {
    // Only execute this logic if running in the browser
    if (isPlatformBrowser(this.platformId)) {
      this.showProfileService.getStudentDetails().subscribe({
        next: (res) => {
          this.studentData = res.data;
          this.initForm();
          this.isLoading = false;
        },
        error: (err) => {
          console.error('Error fetching data', err);
          this.isLoading = false;
        }
      });
    } else {
      // Handle the case where we are on the server (optional)
      this.isLoading = false;
    }
  }

  initForm() {
    this.profileForm = this.fb.group({
      fullName: [this.studentData?.fullName || ''],
      phone: [this.studentData?.phone || ''],
      education: [this.studentData?.education || ''],
      skills: [this.studentData?.skills || ''],
      interests: [this.studentData?.interests || ''],
      careerGoal: [this.studentData?.careerGoal || '']
    });
  }

  onSubmit() {
    if (this.profileForm.valid) {
      this.showProfileService.updateStudentInfo(this.profileForm.value).subscribe({
        next: () => alert('Profile updated successfully!'),
        error: (err) => console.error('Update failed', err)
      });
    }
  }
}