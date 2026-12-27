import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspHousingDayroomUncheckedCreateNestedManyWithoutPodInput } from '../csp-housing-dayroom/csp-housing-dayroom-unchecked-create-nested-many-without-pod.input';

@InputType()
export class CspHousingPodUncheckedCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    facilityId!: string;

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    label!: string;

    @Field(() => Int, {nullable:true})
    sortOrder?: number;

    @Field(() => Boolean, {nullable:true})
    active?: boolean;

    @Field(() => CspHousingDayroomUncheckedCreateNestedManyWithoutPodInput, {nullable:true})
    dayrooms?: CspHousingDayroomUncheckedCreateNestedManyWithoutPodInput;
}
