import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspSchedulePostWhereInput } from './csp-schedule-post-where.input';

@InputType()
export class CspSchedulePostRelationFilter {

    @Field(() => CspSchedulePostWhereInput, {nullable:true})
    is?: CspSchedulePostWhereInput;

    @Field(() => CspSchedulePostWhereInput, {nullable:true})
    isNot?: CspSchedulePostWhereInput;
}
