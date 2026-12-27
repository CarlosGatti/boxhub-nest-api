import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspHousingDayroomCreateNestedManyWithoutPodInput } from '../csp-housing-dayroom/csp-housing-dayroom-create-nested-many-without-pod.input';

@InputType()
export class CspHousingPodCreateWithoutFacilityInput {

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

    @Field(() => CspHousingDayroomCreateNestedManyWithoutPodInput, {nullable:true})
    dayrooms?: CspHousingDayroomCreateNestedManyWithoutPodInput;
}
