import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleEmployeeWhereInput } from './csp-schedule-employee-where.input';

@InputType()
export class CspScheduleEmployeeListRelationFilter {

    @Field(() => CspScheduleEmployeeWhereInput, {nullable:true})
    every?: CspScheduleEmployeeWhereInput;

    @Field(() => CspScheduleEmployeeWhereInput, {nullable:true})
    some?: CspScheduleEmployeeWhereInput;

    @Field(() => CspScheduleEmployeeWhereInput, {nullable:true})
    none?: CspScheduleEmployeeWhereInput;
}
