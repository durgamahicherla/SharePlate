import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

interface Donation {
  id: number; donorName: string; foodName: string; category: string; quantity: number;
  unit: string; city: string; pickupAddress: string; contactNumber: string;
  availableUntil: string; status: string; createdAt?: string;
}
interface Ngo { id: number; name: string; city: string; contactPerson?: string; phone?: string; }
interface Pickup {
  id: number;
  donation: Donation;
  ngo: Ngo;
  pickupDateTime: string;
  notes: string;
  status: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
  <div class="app-shell">
    
<header class="topbar">
  <a class="brand" href="#" (click)="$event.preventDefault(); scrollToTop()">
    <span class="brand-mark">s<span>+</span></span>
    <span>shareplate<small>GOOD FOOD. GOOD KARMA.</small></span>
  </a>

  <nav>
    <a href="#discover">Discover food</a>
    <a href="#partners">NGO partners</a>
    <a href="#how">How it works</a>
    <button class="history-nav-btn" (click)="openDonationHistory()">
      Donation History ↗
    </button>
  </nav>

  <button class="nav-cta" (click)="openForm()">＋ Donate food</button>
</header>


    <main>
      <section class="hero">
        <div class="hero-copy">
          <div class="eyebrow"><span class="pulse"></span> SMALL ACTS. BIG IMPACT.</div>
          <h1>Good food deserves<br><em>a second chance.</em></h1>
          <p class="hero-desc">Turn your extra food into someone's happy meal. SharePlate brings food donors and local NGOs together to make every plate count.</p>
          <div class="hero-actions"><button class="primary-btn" (click)="openForm()">Share your surplus <span>↗</span></button><a class="text-link" href="#discover">Explore donations <span>↓</span></a></div>
          <div class="trust-row"><div class="avatar-stack"><b>🥗</b><b>🤝</b><b>💚</b></div><span>Every meal shared makes a difference</span></div>
        </div>
        <div class="hero-art">
          <div class="art-orbit orbit-one"></div><div class="art-orbit orbit-two"></div>
          <div class="food-illustration"><div class="plate"><div class="plate-inner"><span class="leaf leaf-a">✿</span><span class="leaf leaf-b">✿</span><span class="tomato">●</span><span class="carrot">⌁</span><span class="greens">❋</span></div></div></div>
          <div class="float-card float-top"><span class="float-icon">♧</span><div><strong>Food, not waste</strong><small>Give surplus a purpose</small></div></div>
          <div class="float-card float-bottom"><span class="heart">♥</span><div><strong>One community</strong><small>Many lives touched</small></div></div>
          <span class="sparkle sp1">✳</span><span class="sparkle sp2">✦</span><span class="sparkle sp3">✧</span>
        </div>
        <div class="hero-bottom"><span>01 / SHARE</span><span class="line"></span><span>02 / CONNECT</span><span class="line"></span><span>03 / NOURISH</span></div>
      </section>

      <section class="impact-strip">
        <div><span class="impact-icon">♧</span><strong>{{ donations.length }}</strong><small>Food listings</small></div>
        <div><span class="impact-icon">♡</span><strong>{{ ngos.length }}</strong><small>Community partners</small></div>
        <div><span class="impact-icon">↗</span><strong>{{ pickedCount }}</strong><small>Picked up</small></div>
        <p>“A little food shared is a lot of hope delivered.”</p>
      </section>

     
<!-- Dashboard Summary -->
<section class="dashboard-summary">

  <div class="dashboard-heading">
    <div>
      <div class="eyebrow">YOUR IMPACT</div>
      <h2>Community <em>Dashboard.</em></h2>
      <p>See how your food donations are making a difference.</p>
    </div>
  </div>

  <div class="summary-grid">

    <div class="summary-card">
      <span class="summary-icon">♡</span>
      <h3>{{donations.length}}</h3>
      <p>Total Donations</p>
    </div>

    <div class="summary-card">
      <span class="summary-icon">🥗</span>
      <h3>{{getDonationCount('AVAILABLE')}}</h3>
      <p>Available</p>
    </div>

    <div class="summary-card">
      <span class="summary-icon">📅</span>
      <h3>{{getDonationCount('SCHEDULED')}}</h3>
      <p>Scheduled</p>
    </div>

    <div class="summary-card">
      <span class="summary-icon">✓</span>
      <h3>{{getDonationCount('PICKED_UP')}}</h3>
      <p>Picked Up</p>
    </div>

  </div>
</section>
 

      <section class="section discover" id="discover">
        <div class="section-heading">
          <div><div class="eyebrow">FRESH OPPORTUNITIES</div><h2>Food ready to <em>find a home.</em></h2><p>Browse available donations and connect with a local community partner.</p></div>
          <button class="outline-btn" (click)="loadData()">↻ Refresh listings</button>
        </div>
        <div class="toolbar"><div class="searchbox"><span>⌕</span><input [(ngModel)]="searchText" placeholder="Search food or location..." (input)="applyFilters()"></div>
          <select [(ngModel)]="selectedCity" (change)="applyFilters()"><option value="">All cities</option><option *ngFor="let city of cities" [value]="city">{{city}}</option></select>
          <select [(ngModel)]="selectedCategory" (change)="applyFilters()"><option value="">All categories</option><option>Meals</option><option>Fruits</option><option>Vegetables</option><option>Bakery</option><option>Groceries</option><option>Other</option></select>
        </div>
        <div *ngIf="loading" class="empty-state"><span class="loader"></span><p>Finding food listings...</p></div>
        <div *ngIf="!loading && filteredDonations.length" class="donation-grid">
          <article class="food-card" *ngFor="let item of filteredDonations">
            <div class="food-visual" [ngClass]="visualClass(item.category)"><span class="food-emoji">{{foodEmoji(item.category)}}</span><span class="status-pill" [class.scheduled]="item.status==='SCHEDULED'">{{item.status || 'AVAILABLE'}}</span><span class="food-number">#{{item.id}}</span></div>
            <div class="food-content"><div class="food-meta"><span>{{item.category || 'FOOD'}}</span><span>·</span><span>{{item.city}}</span></div><h3>{{item.foodName}}</h3><p class="quantity">{{item.quantity}} {{item.unit || 'portions'}} <span>available to share</span></p><div class="card-divider"></div><div class="card-footer"><span>⌖ {{item.pickupAddress}}</span><button class="match-btn" (click)="showMatches(item)">Find NGO ↗</button></div>
              <button *ngIf="item.status==='AVAILABLE'" class="picked-btn" (click)="markPicked(item)">Mark picked up</button>
            </div>
          </article>
        </div>
        <div *ngIf="!loading && !filteredDonations.length" class="empty-state"><span class="empty-icon">🥬</span><h3>No food listings just yet</h3><p>Be the first to share something good with your community.</p><button class="primary-btn" (click)="openForm()">＋ Add a donation</button></div>
      </section>

      <section class="partner-band" id="partners"><div class="partner-copy"><div class="eyebrow">BETTER, TOGETHER</div><h2>Local hands.<br><em>Lasting impact.</em></h2><p>We connect surplus food with NGOs working on the ground, so good food reaches the people who need it.</p><a href="#ngo-list" class="text-link">Meet our partners ↓</a></div>
        <div class="partner-panel"><div class="panel-top"><span>COMMUNITY NETWORK</span><span class="live-dot">● ACTIVE</span></div><div class="network-art"><div class="network-line"></div><div class="network-node node-a">🍲</div><div class="network-node node-b">🤝</div><div class="network-node node-c">🏡</div><div class="network-node node-d">💚</div><span class="network-label label-a">DONORS</span><span class="network-label label-b">NGO PARTNERS</span><span class="network-label label-c">COMMUNITY</span></div><div class="panel-bottom"><strong>One simple connection can feed a community.</strong><span>✳</span></div></div>
      </section>

      <section class="section ngo-section" id="ngo-list"><div class="section-heading"><div><div class="eyebrow">OUR COMMUNITY</div><h2>Meet the <em>change-makers.</em></h2><p>NGO partners listed in the SharePlate network.</p></div></div>
        <div class="ngo-grid"><article class="ngo-card" *ngFor="let ngo of ngos"><div class="ngo-symbol">✳</div><div><h3>{{ngo.name}}</h3><p>⌖ {{ngo.city}}</p><small *ngIf="ngo.contactPerson">Contact: {{ngo.contactPerson}}</small></div><a *ngIf="ngo.phone" [href]="'tel:'+ngo.phone" class="call-link">Call ↗</a></article></div>
        <div *ngIf="!ngos.length" class="muted-note">NGO partners will appear here when available.</div>
      </section>

      <section class="how-section" id="how"><div class="eyebrow">THREE SIMPLE STEPS</div><h2>Sharing good is <em>easy.</em></h2><div class="steps"><div class="step"><span>01</span><div class="step-icon">🥘</div><h3>List your food</h3><p>Tell us what surplus food you have and where it can be collected.</p></div><div class="step"><span>02</span><div class="step-icon">🧭</div><h3>Find a local NGO</h3><p>Discover community partners in the same city as your donation.</p></div><div class="step"><span>03</span><div class="step-icon">💚</div><h3>Make it count</h3><p>Coordinate collection and help good food reach someone who needs it.</p></div></div></section>
    </main>

    <footer><a class="brand footer-brand" href="#"><span class="brand-mark">s<span>+</span></span><span>shareplate<small>GOOD FOOD. GOOD KARMA.</small></span></a><p>Less waste. More care. A fuller plate for everyone.</p><span>MADE WITH ♡ FOR THE COMMUNITY</span></footer>
  </div>

  <div class="modal-backdrop" *ngIf="formOpen" (click)="formOpen=false">
    <section class="modal" (click)="$event.stopPropagation()"><button class="close-btn" (click)="formOpen=false">×</button><div class="eyebrow">MAKE A DIFFERENCE</div><h2>Share your <em>surplus.</em></h2><p class="modal-intro">Add a few details so a local NGO can find your food.</p>
      <form (ngSubmit)="createDonation()">
        <div class="form-grid"><label>Your name<input name="donorName" [(ngModel)]="form.donorName" required placeholder="e.g. Ananya"></label><label>Food name<input name="foodName" [(ngModel)]="form.foodName" required placeholder="e.g. Fresh veg meals"></label><label>Category<select name="category" [(ngModel)]="form.category"><option>Meals</option><option>Fruits</option><option>Vegetables</option><option>Bakery</option><option>Groceries</option><option>Other</option></select></label><label>Quantity<input name="quantity" type="number" min="1" [(ngModel)]="form.quantity" required></label><label>Unit<input name="unit" [(ngModel)]="form.unit" placeholder="portions / kg"></label><label>City<input name="city" [(ngModel)]="form.city" required placeholder="e.g. Rajahmundry"></label><label class="full">Pickup address<input name="pickupAddress" [(ngModel)]="form.pickupAddress" required placeholder="Street, area, landmark"></label><label>Contact number<input name="contactNumber" [(ngModel)]="form.contactNumber" required placeholder="Phone number"></label><label>Available until<input name="availableUntil" type="datetime-local" [(ngModel)]="form.availableUntil" required></label></div>
        <p class="form-error" *ngIf="formError">{{formError}}</p><button class="primary-btn submit-btn" type="submit" [disabled]="saving">{{saving?'Publishing...':'Publish donation ↗'}}</button>
      </form>
    </section>
  </div>

  <div class="modal-backdrop" *ngIf="matchesOpen" (click)="matchesOpen=false"><section class="modal match-modal" (click)="$event.stopPropagation()"><button class="close-btn" (click)="matchesOpen=false">×</button><div class="eyebrow">LOCAL CONNECTIONS</div><h2>NGOs near <em>{{activeDonation?.city}}</em></h2><p class="modal-intro">These community partners may be able to collect this donation.</p><div *ngIf="matchingNgos.length; else noMatches" class="match-list"><div class="match-row" *ngFor="let ngo of matchingNgos"><span class="ngo-mini">✳</span><div><strong>{{ngo.name}}</strong><small>{{ngo.city}} <span *ngIf="ngo.phone">· {{ngo.phone}}</span></small></div><a *ngIf="ngo.phone" [href]="'tel:'+ngo.phone">Contact ↗</a>  <button class="match-btn" (click)="openPickupForm(ngo)"> 

<div class="modal-backdrop" *ngIf="pickupOpen"
     (click)="pickupOpen=false">

  <section class="modal pickup-modal"
           (click)="$event.stopPropagation()">

    <button class="close-btn"
            type="button"
            (click)="pickupOpen=false">×</button>

    <div class="eyebrow">FOOD COLLECTION</div>

    <h2>Schedule <em>Pickup.</em></h2>

    <div class="pickup-ngo-info">
      <span class="pickup-ngo-icon">✳</span>
      <div>
        <small>COLLECTING NGO</small>
        <strong>{{selectedNgo?.name}}</strong>
        <span>{{selectedNgo?.city}}</span>
      </div>
    </div>

    <form class="pickup-form" (ngSubmit)="schedulePickup()">

      <div class="pickup-field">
        <label for="pickupDateTime">Pickup date & time</label>
        <input
          id="pickupDateTime"
          type="datetime-local"
          name="pickupDateTime"
          [(ngModel)]="pickupForm.pickupDateTime"
          required>
      </div>

      <div class="pickup-field">
        <label for="pickupNotes">Additional notes</label>
        <textarea
          id="pickupNotes"
          name="notes"
          [(ngModel)]="pickupForm.notes"
          placeholder="Add any pickup instructions..."
          rows="4"></textarea>
      </div>

      <p class="form-error" *ngIf="pickupError">
        {{pickupError}}
      </p>

      <button class="primary-btn submit-btn"
              type="submit"
              [disabled]="pickupSaving">
        {{pickupSaving ? 'Scheduling...' : 'Confirm Pickup ↗'}}
      </button>

    </form>
  </section>
</div>


  Schedule Pickup ↗
</button></div></div><ng-template #noMatches><div class="empty-state compact"><span>🌱</span><p>No matching NGOs found for this city yet.</p></div></ng-template></section></div>
  <div class="toast" *ngIf="toast">{{toast}}</div>


<!-- Donation History Modal -->
<div class="modal-backdrop" *ngIf="historyOpen"
     (click)="historyOpen=false">

  <section class="modal history-modal"
           (click)="$event.stopPropagation()">

    <button class="close-btn"
            type="button"
            (click)="historyOpen=false">×</button>

    <div class="eyebrow">YOUR CONTRIBUTION</div>

    <h2>Donation <em>History.</em></h2>

    <p class="modal-intro">
      Track all the food donations you have shared with the community.
    </p>

    <div class="history-list"
         *ngIf="donationHistory.length > 0; else emptyHistory">

      <div class="history-card"
           *ngFor="let item of donationHistory">

        <div class="history-card-top">
          <div>
            <h3>{{item.foodName}}</h3>
            <p>{{item.quantity}} {{item.unit}} · {{item.city}}</p>
          </div>

          <span class="history-status"
                [ngClass]="item.status.toLowerCase()">
            {{item.status}}
          </span>
        </div>

        <div class="history-details">
          <span>Donor: {{item.donorName}}</span>
          <span>Category: {{item.category}}</span>
        </div>

        <div class="history-address">
          📍 {{item.pickupAddress}}
        </div>

<div class="pickup-history-info"
     *ngFor="let pickup of pickupHistory">

  <ng-container *ngIf="pickup.donation.id === item.id">

    <div class="pickup-history-heading">
      <span>🚚</span>
      <strong>Pickup Details</strong>
    </div>

    <p><b>NGO:</b> {{pickup.ngo.name}}</p>

    <p>
      <b>Pickup Date:</b>
      {{pickup.pickupDateTime | date:'dd MMM yyyy, hh:mm a'}}
    </p>

    <p *ngIf="pickup.notes">
      <b>Notes:</b> {{pickup.notes}}
    </p>

    <p><b>Pickup Status:</b> {{pickup.status}}</p>

  </ng-container>
</div>


      </div>
    </div>

    <ng-template #emptyHistory>
      <div class="empty-state compact">
        <span>🌱</span>
        <p>No donations found yet. Start sharing food!</p>
      </div>
    </ng-template>

  </section>
</div>

  `,
  styles: []
})
export class AppComponent implements OnInit {
  private http = inject(HttpClient);
  private readonly api = 'https://shareplate-api-l73e.onrender.com/api';
  donations: Donation[] = []; filteredDonations: Donation[] = []; ngos: Ngo[] = [];
  historyOpen = false;
donationHistory: Donation[] = [];
pickupHistory: Pickup[] = [];
  loading = false; saving = false; formOpen = false; matchesOpen = false;
  searchText = ''; selectedCity = ''; selectedCategory = ''; toast = ''; formError = '';
  activeDonation: Donation | null = null; matchingNgos: Ngo[] = [];
  pickupOpen = false;
pickupSaving = false;
pickupError = '';

selectedNgo: Ngo | null = null;

pickupForm = {
  pickupDateTime: '',
  notes: ''
};
  form = this.emptyForm();

  get cities(): string[] { return [...new Set(this.donations.map(d => d.city).filter(Boolean))].sort(); }
  get pickedCount(): number { return this.donations.filter(d => d.status === 'PICKED_UP').length; }

  ngOnInit(): void { this.loadData(); }
  emptyForm(): any { return { donorName:'', foodName:'', category:'Meals', quantity:1, unit:'portions', city:'', pickupAddress:'', contactNumber:'', availableUntil:'' }; }
  loadData(): void {
    this.loading = true;
    this.http.get<Donation[]>(`${this.api}/donations`).subscribe({next: data => { this.donations = data || []; this.applyFilters(); this.loading = false; }, error: () => { this.loading = false; this.notify('Could not load donations. Is the backend running?'); }});
    this.http.get<Ngo[]>(`${this.api}/ngos`).subscribe({next: data => this.ngos = data || [], error: () => this.ngos = []});
  }
  applyFilters(): void {
    const q = this.searchText.toLowerCase().trim();
    this.filteredDonations = this.donations.filter(d => (!q || `${d.foodName} ${d.city} ${d.pickupAddress}`.toLowerCase().includes(q)) && (!this.selectedCity || d.city === this.selectedCity) && (!this.selectedCategory || d.category === this.selectedCategory));
  }
  openForm(): void { this.formError=''; this.form=this.emptyForm(); this.formOpen=true; }
  createDonation(): void {
    this.saving=true; this.formError='';
    const payload = {...this.form, quantity:Number(this.form.quantity), availableUntil:this.form.availableUntil ? new Date(this.form.availableUntil).toISOString() : null};
    this.http.post<Donation>(`${this.api}/donations`, payload).subscribe({next: () => { this.saving=false; this.formOpen=false; this.notify('Your food donation is now listed. Thank you!'); this.loadData(); }, error: err => { this.saving=false; this.formError=err?.error?.message || 'Could not publish. Please check the details and try again.'; }});
  }
  showMatches(item: Donation): void {
    this.activeDonation=item; this.matchingNgos=[];
    this.http.get<Ngo[]>(`${this.api}/donations/${item.id}/matches`).subscribe({next: data => {this.matchingNgos=data || []; this.matchesOpen=true;}, error: () => {this.matchingNgos=this.ngos.filter(n=>n.city?.toLowerCase()===item.city?.toLowerCase()); this.matchesOpen=true;}});
  }

  
openDonationHistory(): void {
  this.http.get<Donation[]>(`${this.api}/donations`).subscribe({
    next: (donations) => {
      this.donationHistory = donations;

      this.http.get<Pickup[]>(`${this.api}/pickups`).subscribe({
        next: (pickups) => {
          this.pickupHistory = pickups;
          this.historyOpen = true;
        },
        error: () => {
          this.notify('Could not load pickup details.');
        }
      });
    },
    error: () => {
      this.notify('Could not load donation history.');
    }
  });
}


  openPickupForm(ngo: Ngo): void {
  this.selectedNgo = ngo;

  this.pickupForm = {
    pickupDateTime: '',
    notes: ''
  };

  this.pickupError = '';
  this.pickupOpen = true;
}


schedulePickup(): void {
  if (!this.activeDonation || !this.selectedNgo) {
    this.pickupError = 'Please select a donation and NGO.';
    return;
  }

  if (!this.pickupForm.pickupDateTime) {
    this.pickupError = 'Please select pickup date and time.';
    return;
  }

  this.pickupSaving = true;
  this.pickupError = '';

  const payload = {
    donationId: this.activeDonation.id,
    ngoId: this.selectedNgo.id,
    pickupDateTime: this.pickupForm.pickupDateTime,
    notes: this.pickupForm.notes
  };

  this.http.post(`${this.api}/pickups`, payload).subscribe({
    
next: () => {
  this.pickupSaving = false;

  const donationId = this.activeDonation!.id;

  this.donations = this.donations.map(item =>
    item.id === donationId
      ? { ...item, status: 'SCHEDULED' }
      : item
  );

  this.filteredDonations = this.filteredDonations.map(item =>
    item.id === donationId
      ? { ...item, status: 'SCHEDULED' }
      : item
  );

  if (this.activeDonation) {
    this.activeDonation.status = 'SCHEDULED';
  }

  this.pickupOpen = false;
  this.matchesOpen = false;

  this.notify('Pickup scheduled successfully!');
},

    error: () => {
      this.pickupSaving = false;
      this.pickupError = 'Could not schedule pickup. Please try again.';
    }
  });
}

  markPicked(item: Donation): void {
    this.http.patch(`${this.api}/donations/${item.id}/status`, null, {params:{value:'PICKED_UP'}}).subscribe({next: () => {this.notify('Donation marked as picked up.'); this.loadData();}, error: () => this.notify('Could not update status. Please try again.')});
  }
  foodEmoji(category: string): string { const c=(category||'').toLowerCase(); if(c.includes('fruit'))return '🍎'; if(c.includes('veget'))return '🥬'; if(c.includes('bak'))return '🥐'; if(c.includes('groc'))return '🧺'; return '🍲'; }
  visualClass(category: string): string { return 'visual-'+(category||'meal').toLowerCase().replace(/[^a-z]/g,''); }
  notify(message: string): void { this.toast=message; setTimeout(()=>this.toast='',3200); }
  scrollToTop(): void { window.scrollTo({top:0,behavior:'smooth'}); }


getDonationCount(status: string): number {
  return this.donations.filter(
    item => item.status === status
  ).length;
}

}