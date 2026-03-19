import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { MockDbService } from '../../../core/services/mock-db.service';
import { FormsModule } from '@angular/forms';
import { ComplaintCase, CaseKind } from '../../../core/interfaces/case.interface';
import {
  CASE_TYPES,
  PRIORITIES,
  COMPLAINT_REASONS,
} from '../../../core/data/catalogs.data';

@Component({
  selector: 'app-case-create',
  imports: [FormsModule],
  templateUrl: './case-create.html',
  styleUrl: './case-create.css',
})
export class CaseCreate {
  db = inject(MockDbService);
  router = inject(Router);

  // Catalogs exposed to the template
  caseTypes = CASE_TYPES.filter(t => t.active);
  priorities = PRIORITIES.filter(p => p.active);
  reasons = COMPLAINT_REASONS.filter(r => r.active);

  // Form fields
  title = '';
  description = '';
  kind: CaseKind = 'QUEJA';
  priorityId = 2;
  reasonId = 1;

  submitted = false;

  get isValid() {
    return this.title.trim().length > 0 && this.description.trim().length > 0;
  }

  cancel() {
    this.router.navigate(['/cases']);
  }

  save() {
    this.submitted = true;
    if (!this.isValid) return;

    const newCase: ComplaintCase = {
      id: Date.now(),
      caseNumber: 'QR-' + Date.now(),
      kind: this.kind,
      title: this.title,
      description: this.description,
      clientId: 1,
      branchId: 1,
      channelId: 1,
      reasonId: +this.reasonId,
      priorityId: +this.priorityId,
      statusId: 1,
      registeredAt: new Date().toISOString(),
      createdBy: 1,
    };

    this.db.cases.update(cases => [...cases, newCase]);
    this.router.navigate(['/cases']);
  }
}
