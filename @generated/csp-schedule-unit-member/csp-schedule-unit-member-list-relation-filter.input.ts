import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitMemberWhereInput } from './csp-schedule-unit-member-where.input';

@InputType()
export class CspScheduleUnitMemberListRelationFilter {

    @Field(() => CspScheduleUnitMemberWhereInput, {nullable:true})
    every?: CspScheduleUnitMemberWhereInput;

    @Field(() => CspScheduleUnitMemberWhereInput, {nullable:true})
    some?: CspScheduleUnitMemberWhereInput;

    @Field(() => CspScheduleUnitMemberWhereInput, {nullable:true})
    none?: CspScheduleUnitMemberWhereInput;
}
