import { JsonPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
  email,
  form,
  FormField,
  FormRoot,
  minLength,
  required,
} from '@angular/forms/signals';

interface User {
  email: string;
  password: string;
  confirmPassword: string;
  startDate: string;
  endDate: string;
}

@Component({
  selector: 'app-root',
  imports: [FormRoot, FormField, JsonPipe],
  template: `
    <div class="min-h-screen bg-gray-100 px-4 py-12 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-md rounded-lg bg-white p-8 shadow-md">
        <h1 class="mb-6 text-3xl font-bold text-gray-900">Registration Form</h1>
        <p class="mb-6 text-sm text-gray-600">
          This form demonstrates cross field validation with reactive forms
        </p>

        <form [formRoot]="formUser" class="space-y-6">
          <div>
            <label
              for="email"
              class="mb-2 block text-sm font-medium text-gray-700">
              Email
              <span class="text-red-500">*</span>
            </label>
            <input
              id="email"
              type="email"
              [formField]="formUser.email"
              class="w-full rounded-md border border-gray-300 px-4 py-2 transition outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
              [class.border-red-500]="
                formUser.email().invalid() && formUser.email().touched()
              " />
            @if (formUser.email().invalid() && formUser.email().touched()) {
              <p class="mt-1 text-sm text-red-600">
                @for (err of formUser.email().errors(); track err) {
                  {{ err.message }}
                }
              </p>
            }
          </div>

          <div>
            <label
              for="password"
              class="mb-2 block text-sm font-medium text-gray-700">
              Password
              <span class="text-red-500">*</span>
            </label>
            <input
              id="password"
              type="password"
              [formField]="formUser.password"
              placeholder="Enter your password"
              class="w-full rounded-md border border-gray-300 px-4 py-2 transition outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
              [class.border-red-500]="
                formUser.password().invalid() && formUser.password().touched()
              " />
            @if (
              formUser.password().invalid() && formUser.password().touched()
            ) {
              <p class="mt-1 text-sm text-red-600">
                @for (err of formUser.password().errors(); track err) {
                  {{ err.message }}
                }
              </p>
            }
          </div>

          <div>
            <label
              for="confirmPassword"
              class="mb-2 block text-sm font-medium text-gray-700">
              Confirm Password
              <span class="text-red-500">*</span>
            </label>
            <input
              id="confirmPassword"
              type="password"
              [formField]="formUser.confirmPassword"
              placeholder="Confirm your password"
              class="w-full rounded-md border border-gray-300 px-4 py-2 transition outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
              [class.border-red-500]="
                formUser.confirmPassword().invalid() &&
                formUser.confirmPassword().touched()
              " />
            @if (
              formUser.confirmPassword().invalid() &&
              formUser.confirmPassword().touched()
            ) {
              <p class="mt-1 text-sm text-red-600">
                @for (err of formUser.confirmPassword().errors(); track err) {
                  {{ err.message }}
                }
              </p>
            }
          </div>

          <div>
            <label
              for="startDate"
              class="mb-2 block text-sm font-medium text-gray-700">
              Start Date
              <span class="text-red-500">*</span>
            </label>
            <input
              id="startDate"
              type="date"
              [formField]="formUser.startDate"
              class="w-full rounded-md border border-gray-300 px-4 py-2 transition outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
              [class.border-red-500]="
                formUser.startDate().invalid() && formUser.startDate().touched()
              " />
            @if (
              formUser.startDate().invalid() && formUser.startDate().touched()
            ) {
              <p class="mt-1 text-sm text-red-600">Start date is required</p>
            }
          </div>

          <div>
            <label
              for="endDate"
              class="mb-2 block text-sm font-medium text-gray-700">
              End Date
              <span class="text-red-500">*</span>
            </label>
            <input
              id="endDate"
              type="date"
              [formField]="formUser.endDate"
              class="w-full rounded-md border border-gray-300 px-4 py-2 transition outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
              [class.border-red-500]="
                formUser.endDate().invalid() && formUser.endDate().touched()
              " />
            @if (formUser.endDate().invalid() && formUser.endDate().touched()) {
              <p class="mt-1 text-sm text-red-600">
                @for (err of formUser.endDate().errors(); track err) {
                  {{ err.message }}
                }
              </p>
            }
          </div>

          <div class="flex gap-4">
            <button
              type="submit"
              [disabled]="formUser().invalid()"
              class="flex-1 rounded-md bg-blue-600 px-4 py-2 font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-400">
              Submit
            </button>
            <button
              type="button"
              (click)="onReset()"
              class="flex-1 rounded-md bg-gray-300 px-4 py-2 font-medium text-gray-700 transition hover:bg-gray-400">
              Reset
            </button>
          </div>
        </form>

        <div class="mt-8 rounded-md bg-gray-50 p-4">
          <h2 class="mb-2 text-lg font-semibold text-gray-900">Form Status</h2>
          <div class="space-y-2 text-sm">
            <div class="flex justify-between">
              <span class="font-medium text-gray-700">Valid:</span>
              <span
                [class.text-green-600]="formUser().valid()"
                [class.text-red-600]="formUser().invalid()">
                {{ formUser().valid() ? 'Yes' : 'No' }}
              </span>
            </div>
            <div class="flex justify-between">
              <span class="font-medium text-gray-700">Touched:</span>
              <span>{{ formUser().touched() ? 'Yes' : 'No' }}</span>
            </div>
            <div class="flex justify-between">
              <span class="font-medium text-gray-700">Dirty:</span>
              <span>{{ formUser().dirty() ? 'Yes' : 'No' }}</span>
            </div>
          </div>
          <div class="mt-4">
            <h3 class="mb-2 font-medium text-gray-700">Form Value:</h3>
            <pre
              class="overflow-x-auto rounded bg-gray-800 p-3 text-xs text-gray-100"
              >{{ formUser().value() | json }}</pre
            >
          </div>
        </div>

        @if (isSubmitted()) {
          <div class="mt-6 rounded-md border border-green-300 bg-green-50 p-4">
            <h2 class="mb-2 text-lg font-semibold text-green-900">
              Form Submitted Successfully!
            </h2>
            <pre
              class="overflow-x-auto rounded bg-green-800 p-3 text-xs text-green-100"
              >{{ formUser().value() | json }}</pre
            >
          </div>
        }
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class AppComponent {
  public isSubmitted = signal(false);

  private userData: User = {
    email: '',
    password: '',
    confirmPassword: '',
    startDate: '',
    endDate: '',
  };
  private userState = signal<User>(this.userData);

  formUser = form<User>(
    this.userState,
    (schemaPath) => {
      const requiredMessage = (field: string) => ({
        message: `${field} is required`,
      });
      email(schemaPath.email, {
        message: 'Please enter a valid email address',
      });
      required(schemaPath.email, requiredMessage('Email'));
      required(schemaPath.password, requiredMessage('Password'));
      minLength(schemaPath.password, 6, {
        message: `Password must be at least 6 characters`,
      });
      required(schemaPath.confirmPassword, requiredMessage('Confirm password'));
      required(schemaPath.startDate, requiredMessage('Start date'));
      required(schemaPath.endDate, requiredMessage('End date'));
    },
    {
      submission: {
        action: async () => {
          this.isSubmitted.set(true);
        },
      },
    },
  );

  onReset() {
    this.formUser().reset(this.userData);
    this.isSubmitted.set(false);
  }
}
