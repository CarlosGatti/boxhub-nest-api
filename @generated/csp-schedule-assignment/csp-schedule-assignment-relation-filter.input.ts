import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleAssignmentWhereInput } from './csp-schedule-assignment-where.input';

@InputType()
export class CspScheduleAssignmentRelationFilter {

    @Field(() => CspScheduleAssignmentWhereInput, {nullable:true})
    is?: CspScheduleAssignmentWhereInput;

    @Field(() => CspScheduleAssignmentWhereInput, {nullable:true})
    isNot?: CspScheduleAssignmentWhereInput;
}
