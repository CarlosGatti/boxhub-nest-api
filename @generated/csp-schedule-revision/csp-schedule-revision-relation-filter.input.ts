import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleRevisionWhereInput } from './csp-schedule-revision-where.input';

@InputType()
export class CspScheduleRevisionRelationFilter {

    @Field(() => CspScheduleRevisionWhereInput, {nullable:true})
    is?: CspScheduleRevisionWhereInput;

    @Field(() => CspScheduleRevisionWhereInput, {nullable:true})
    isNot?: CspScheduleRevisionWhereInput;
}
