import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { productDetailGuard } from './product-detail.guard';

describe('productDetailGuard', () => {
  let router: Router;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        { provide: Router, useValue: { navigate: jasmine.createSpy('navigate') } }
      ]
    });
    router = TestBed.inject(Router);
  });

  it('should allow access for valid id', () => {
    const route = { paramMap: { get: () => '1' } } as unknown as ActivatedRouteSnapshot;
    const result = TestBed.runInInjectionContext(() => productDetailGuard(route, {} as any));
    expect(result).toBeTrue();
  });

  it('should deny access for invalid id', () => {
    spyOn(window, 'alert');
    const route = { paramMap: { get: () => '0' } } as unknown as ActivatedRouteSnapshot;
    const result = TestBed.runInInjectionContext(() => productDetailGuard(route, {} as any));
    expect(result).toBeFalse();
    expect(router.navigate).toHaveBeenCalledWith(['/products']);
  });
});
