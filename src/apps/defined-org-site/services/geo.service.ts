import { Injectable } from '@nestjs/common';
import { searchUsStates } from '../constants/us-states';

@Injectable()
export class GeoService {
  searchUsStates(query?: string) {
    return { data: searchUsStates(query) };
  }
}
