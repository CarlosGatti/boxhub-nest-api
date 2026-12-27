import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingTierKind } from '../prisma/csp-housing-tier-kind.enum';
import { Int } from '@nestjs/graphql';
import { CspHousingDayroomCreateNestedOneWithoutTiersInput } from '../csp-housing-dayroom/csp-housing-dayroom-create-nested-one-without-tiers.input';

@InputType()
export class CspHousingTierCreateWithoutCellsInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    label!: string;

    @Field(() => CspHousingTierKind, {nullable:true})
    tierKind?: keyof typeof CspHousingTierKind;

    @Field(() => Int, {nullable:true})
    sortOrder?: number;

    @Field(() => Boolean, {nullable:true})
    active?: boolean;

    @Field(() => CspHousingDayroomCreateNestedOneWithoutTiersInput, {nullable:false})
    dayroom!: CspHousingDayroomCreateNestedOneWithoutTiersInput;
}
