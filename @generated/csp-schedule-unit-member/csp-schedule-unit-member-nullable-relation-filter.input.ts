import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitMemberWhereInput } from './csp-schedule-unit-member-where.input';

@InputType()
export class CspScheduleUnitMemberNullableRelationFilter {

    @Field(() => CspScheduleUnitMemberWhereInput, {nullable:true})
    is?: CspScheduleUnitMemberWhereInput;

    @Field(() => CspScheduleUnitMemberWhereInput, {nullable:true})
    isNot?: CspScheduleUnitMemberWhereInput;
}
