import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspHousingTier } from '../csp-housing-tier/csp-housing-tier.model';
import { CspHousingAssignment } from '../csp-housing-assignment/csp-housing-assignment.model';
import { CspHousingCellCount } from './csp-housing-cell-count.output';

@ObjectType()
export class CspHousingCell {

    @Field(() => ID, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    tierId!: string;

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    label!: string;

    @Field(() => Int, {nullable:false,defaultValue:1})
    capacity!: number;

    @Field(() => Boolean, {nullable:false,defaultValue:true})
    active!: boolean;

    @Field(() => CspHousingTier, {nullable:false})
    tier?: CspHousingTier;

    @Field(() => [CspHousingAssignment], {nullable:true})
    assignments?: Array<CspHousingAssignment>;

    @Field(() => CspHousingCellCount, {nullable:false})
    _count?: CspHousingCellCount;
}
