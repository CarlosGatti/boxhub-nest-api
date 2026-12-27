import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitWhereInput } from './csp-schedule-unit-where.input';

@InputType()
export class CspScheduleUnitNullableRelationFilter {

    @Field(() => CspScheduleUnitWhereInput, {nullable:true})
    is?: CspScheduleUnitWhereInput;

    @Field(() => CspScheduleUnitWhereInput, {nullable:true})
    isNot?: CspScheduleUnitWhereInput;
}
