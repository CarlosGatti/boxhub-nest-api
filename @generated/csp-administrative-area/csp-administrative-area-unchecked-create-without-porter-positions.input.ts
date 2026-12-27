import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspAdministrativeAreaType } from '../prisma/csp-administrative-area-type.enum';
import { Int } from '@nestjs/graphql';

@InputType()
export class CspAdministrativeAreaUncheckedCreateWithoutPorterPositionsInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    facilityId!: string;

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    label!: string;

    @Field(() => CspAdministrativeAreaType, {nullable:true})
    areaType?: keyof typeof CspAdministrativeAreaType;

    @Field(() => Int, {nullable:true})
    sortOrder?: number;

    @Field(() => Boolean, {nullable:true})
    active?: boolean;
}
