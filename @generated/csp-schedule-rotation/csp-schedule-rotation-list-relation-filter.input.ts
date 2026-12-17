import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleRotationWhereInput } from './csp-schedule-rotation-where.input';

@InputType()
export class CspScheduleRotationListRelationFilter {

    @Field(() => CspScheduleRotationWhereInput, {nullable:true})
    every?: CspScheduleRotationWhereInput;

    @Field(() => CspScheduleRotationWhereInput, {nullable:true})
    some?: CspScheduleRotationWhereInput;

    @Field(() => CspScheduleRotationWhereInput, {nullable:true})
    none?: CspScheduleRotationWhereInput;
}
