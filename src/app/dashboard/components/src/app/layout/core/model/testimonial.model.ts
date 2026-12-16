export type TestimonialStatus = 'Pending' | 'Accepted' | 'Rejected';

export interface ITestimonial {
  _id: string;
  name: string;
  rating: number;
  message: string;
  status: TestimonialStatus;
  createdAt: string;
}

export interface IAddTestimonial {
  name: string;
  rating: number;
  message: string;
}
