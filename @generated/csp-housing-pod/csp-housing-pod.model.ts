import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspOperationsFacility } from '../csp-operations-facility/csp-operations-facility.model';
import { CspHousingDayroom } from '../csp-housing-dayroom/csp-housing-dayroom.model';
import { CspHousingPodCount } from './csp-housing-pod-count.output';

@ObjectType()
export class CspHousingPod {

    @Field(() => ID, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    facilityId!: string;

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    label!: string;

    @Field(() => Int, {nullable:false,defaultValue:0})
    sortOrder!: number;

    @Field(() => Boolean, {nullable:false,defaultValue:true})
    active!: boolean;

    @Field(() => CspOperationsFacility, {nullable:false})
    facility?: CspOperationsFacility;

    @Field(() => [CspHousingDayroom], {nullable:true})
    dayrooms?: Array<CspHousingDayroom>;

    @Field(() => CspHousingPodCount, {nullable:false})
    _count?: CspHousingPodCount;
}
