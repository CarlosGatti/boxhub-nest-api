import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-type-json';
import { Int } from '@nestjs/graphql';
import { CspScheduleUnit } from '../csp-schedule-unit/csp-schedule-unit.model';

@ObjectType()
export class CspScheduleRotation {

    @Field(() => ID, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    unitId!: string;

    @Field(() => String, {nullable:true})
    teamId!: string | null;

    @Field(() => String, {nullable:false})
    label!: string;

    @Field(() => Date, {nullable:false})
    anchorDate!: Date;

    @Field(() => GraphQLJSON, {nullable:false})
    pattern!: any;

    @Field(() => Date, {nullable:false})
    effectiveFrom!: Date;

    @Field(() => Date, {nullable:true})
    effectiveTo!: Date | null;

    @Field(() => Int, {nullable:false,defaultValue:1})
    version!: number;

    @Field(() => CspScheduleUnit, {nullable:false})
    unit?: CspScheduleUnit;
}
