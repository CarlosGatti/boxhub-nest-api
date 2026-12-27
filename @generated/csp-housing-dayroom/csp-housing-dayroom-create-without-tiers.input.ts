import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspHousingPodCreateNestedOneWithoutDayroomsInput } from '../csp-housing-pod/csp-housing-pod-create-nested-one-without-dayrooms.input';

@InputType()
export class CspHousingDayroomCreateWithoutTiersInput {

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
}
