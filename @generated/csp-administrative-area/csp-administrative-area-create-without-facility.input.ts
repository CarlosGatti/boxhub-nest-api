import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspAdministrativeAreaType } from '../prisma/csp-administrative-area-type.enum';
import { Int } from '@nestjs/graphql';
import { CspPorterPositionCreateNestedManyWithoutAdministrativeAreaInput } from '../csp-porter-position/csp-porter-position-create-nested-many-without-administrative-area.input';

@InputType()
export class CspAdministrativeAreaCreateWithoutFacilityInput {

    @Field(() => String, {nullable:true})
    id?: string;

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

    @Field(() => CspPorterPositionCreateNestedManyWithoutAdministrativeAreaInput, {nullable:true})
    porterPositions?: CspPorterPositionCreateNestedManyWithoutAdministrativeAreaInput;
}
