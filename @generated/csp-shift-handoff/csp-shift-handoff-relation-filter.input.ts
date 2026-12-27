import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspShiftHandoffWhereInput } from './csp-shift-handoff-where.input';

@InputType()
export class CspShiftHandoffRelationFilter {

    @Field(() => CspShiftHandoffWhereInput, {nullable:true})
    is?: CspShiftHandoffWhereInput;

    @Field(() => CspShiftHandoffWhereInput, {nullable:true})
    isNot?: CspShiftHandoffWhereInput;
}
