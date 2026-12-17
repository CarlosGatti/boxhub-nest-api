import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspSchedulePostWhereInput } from './csp-schedule-post-where.input';

@InputType()
export class CspSchedulePostListRelationFilter {

    @Field(() => CspSchedulePostWhereInput, {nullable:true})
    every?: CspSchedulePostWhereInput;

    @Field(() => CspSchedulePostWhereInput, {nullable:true})
    some?: CspSchedulePostWhereInput;

    @Field(() => CspSchedulePostWhereInput, {nullable:true})
    none?: CspSchedulePostWhereInput;
}
