import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleReplacementWhereInput } from './csp-schedule-replacement-where.input';

@InputType()
export class CspScheduleReplacementListRelationFilter {

    @Field(() => CspScheduleReplacementWhereInput, {nullable:true})
    every?: CspScheduleReplacementWhereInput;

    @Field(() => CspScheduleReplacementWhereInput, {nullable:true})
    some?: CspScheduleReplacementWhereInput;

    @Field(() => CspScheduleReplacementWhereInput, {nullable:true})
    none?: CspScheduleReplacementWhereInput;
}
