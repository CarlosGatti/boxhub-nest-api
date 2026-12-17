import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { CspScheduleUnit } from '../csp-schedule-unit/csp-schedule-unit.model';

@ObjectType()
export class CspScheduleCode {

    @Field(() => ID, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    unitId!: string;

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    label!: string;

    @Field(() => Boolean, {nullable:false,defaultValue:true})
    countsAsWork!: boolean;

    @Field(() => Boolean, {nullable:false,defaultValue:false})
    needsReview!: boolean;

    @Field(() => CspScheduleUnit, {nullable:false})
    unit?: CspScheduleUnit;
}
