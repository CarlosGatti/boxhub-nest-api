import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleAbsenceWhereInput } from './csp-schedule-absence-where.input';

@InputType()
export class CspScheduleAbsenceRelationFilter {

    @Field(() => CspScheduleAbsenceWhereInput, {nullable:true})
    is?: CspScheduleAbsenceWhereInput;

    @Field(() => CspScheduleAbsenceWhereInput, {nullable:true})
    isNot?: CspScheduleAbsenceWhereInput;
}
