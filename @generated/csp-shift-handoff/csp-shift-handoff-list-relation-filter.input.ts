import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspShiftHandoffWhereInput } from './csp-shift-handoff-where.input';

@InputType()
export class CspShiftHandoffListRelationFilter {

    @Field(() => CspShiftHandoffWhereInput, {nullable:true})
    every?: CspShiftHandoffWhereInput;

    @Field(() => CspShiftHandoffWhereInput, {nullable:true})
    some?: CspShiftHandoffWhereInput;

    @Field(() => CspShiftHandoffWhereInput, {nullable:true})
    none?: CspShiftHandoffWhereInput;
}
