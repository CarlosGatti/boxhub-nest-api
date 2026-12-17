import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleCodeWhereInput } from './csp-schedule-code-where.input';

@InputType()
export class CspScheduleCodeListRelationFilter {

    @Field(() => CspScheduleCodeWhereInput, {nullable:true})
    every?: CspScheduleCodeWhereInput;

    @Field(() => CspScheduleCodeWhereInput, {nullable:true})
    some?: CspScheduleCodeWhereInput;

    @Field(() => CspScheduleCodeWhereInput, {nullable:true})
    none?: CspScheduleCodeWhereInput;
}
