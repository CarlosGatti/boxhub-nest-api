import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspShiftHandoffRequestWhereInput } from './csp-shift-handoff-request-where.input';

@InputType()
export class CspShiftHandoffRequestListRelationFilter {

    @Field(() => CspShiftHandoffRequestWhereInput, {nullable:true})
    every?: CspShiftHandoffRequestWhereInput;

    @Field(() => CspShiftHandoffRequestWhereInput, {nullable:true})
    some?: CspShiftHandoffRequestWhereInput;

    @Field(() => CspShiftHandoffRequestWhereInput, {nullable:true})
    none?: CspShiftHandoffRequestWhereInput;
}
