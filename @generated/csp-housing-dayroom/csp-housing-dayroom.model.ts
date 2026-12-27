import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspHousingPod } from '../csp-housing-pod/csp-housing-pod.model';
import { CspHousingTier } from '../csp-housing-tier/csp-housing-tier.model';
import { CspHousingDayroomCount } from './csp-housing-dayroom-count.output';

@ObjectType()
export class CspHousingDayroom {

    @Field(() => ID, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    podId!: string;

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    label!: string;

    @Field(() => Int, {nullable:false,defaultValue:0})
    sortOrder!: number;

    @Field(() => Boolean, {nullable:false,defaultValue:true})
    active!: boolean;

    @Field(() => CspHousingPod, {nullable:false})
    pod?: CspHousingPod;

    @Field(() => [CspHousingTier], {nullable:true})
    tiers?: Array<CspHousingTier>;

    @Field(() => CspHousingDayroomCount, {nullable:false})
    _count?: CspHousingDayroomCount;
}
