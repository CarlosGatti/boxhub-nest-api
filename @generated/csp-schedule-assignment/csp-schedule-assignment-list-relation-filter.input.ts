import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleAssignmentWhereInput } from './csp-schedule-assignment-where.input';

@InputType()
export class CspScheduleAssignmentListRelationFilter {

    @Field(() => CspScheduleAssignmentWhereInput, {nullable:true})
    every?: CspScheduleAssignmentWhereInput;

    @Field(() => CspScheduleAssignmentWhereInput, {nullable:true})
    some?: CspScheduleAssignmentWhereInput;

    @Field(() => CspScheduleAssignmentWhereInput, {nullable:true})
    none?: CspScheduleAssignmentWhereInput;
}
