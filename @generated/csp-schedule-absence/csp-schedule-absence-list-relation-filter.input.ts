import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleAbsenceWhereInput } from './csp-schedule-absence-where.input';

@InputType()
export class CspScheduleAbsenceListRelationFilter {

    @Field(() => CspScheduleAbsenceWhereInput, {nullable:true})
    every?: CspScheduleAbsenceWhereInput;

    @Field(() => CspScheduleAbsenceWhereInput, {nullable:true})
    some?: CspScheduleAbsenceWhereInput;

    @Field(() => CspScheduleAbsenceWhereInput, {nullable:true})
    none?: CspScheduleAbsenceWhereInput;
}
