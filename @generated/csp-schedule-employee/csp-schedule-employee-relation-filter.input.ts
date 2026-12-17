import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleEmployeeWhereInput } from './csp-schedule-employee-where.input';

@InputType()
export class CspScheduleEmployeeRelationFilter {

    @Field(() => CspScheduleEmployeeWhereInput, {nullable:true})
    is?: CspScheduleEmployeeWhereInput;

    @Field(() => CspScheduleEmployeeWhereInput, {nullable:true})
    isNot?: CspScheduleEmployeeWhereInput;
}
