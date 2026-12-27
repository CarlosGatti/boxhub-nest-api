import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspHousingPodCreateNestedOneWithoutDayroomsInput } from '../csp-housing-pod/csp-housing-pod-create-nested-one-without-dayrooms.input';
import { CspHousingTierCreateNestedManyWithoutDayroomInput } from '../csp-housing-tier/csp-housing-tier-create-nested-many-without-dayroom.input';

@InputType()
export class CspHousingDayroomCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    label!: string;

    @Field(() => Int, {nullable:true})
    sortOrder?: number;

    @Field(() => Boolean, {nullable:true})
    active?: boolean;

    @Field(() => CspHousingPodCreateNestedOneWithoutDayroomsInput, {nullable:false})
    pod!: CspHousingPodCreateNestedOneWithoutDayroomsInput;

    @Field(() => CspHousingTierCreateNestedManyWithoutDayroomInput, {nullable:true})
    tiers?: CspHousingTierCreateNestedManyWithoutDayroomInput;
}
