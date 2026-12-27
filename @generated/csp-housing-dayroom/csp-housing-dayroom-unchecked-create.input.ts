import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspHousingTierUncheckedCreateNestedManyWithoutDayroomInput } from '../csp-housing-tier/csp-housing-tier-unchecked-create-nested-many-without-dayroom.input';

@InputType()
export class CspHousingDayroomUncheckedCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    podId!: string;

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    label!: string;

    @Field(() => Int, {nullable:true})
    sortOrder?: number;

    @Field(() => Boolean, {nullable:true})
    active?: boolean;

    @Field(() => CspHousingTierUncheckedCreateNestedManyWithoutDayroomInput, {nullable:true})
    tiers?: CspHousingTierUncheckedCreateNestedManyWithoutDayroomInput;
}
