import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleRevisionWhereInput } from './csp-schedule-revision-where.input';

@InputType()
export class CspScheduleRevisionListRelationFilter {

    @Field(() => CspScheduleRevisionWhereInput, {nullable:true})
    every?: CspScheduleRevisionWhereInput;

    @Field(() => CspScheduleRevisionWhereInput, {nullable:true})
    some?: CspScheduleRevisionWhereInput;

    @Field(() => CspScheduleRevisionWhereInput, {nullable:true})
    none?: CspScheduleRevisionWhereInput;
}
