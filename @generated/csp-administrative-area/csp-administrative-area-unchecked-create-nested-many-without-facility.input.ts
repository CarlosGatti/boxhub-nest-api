import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspAdministrativeAreaCreateWithoutFacilityInput } from './csp-administrative-area-create-without-facility.input';
import { Type } from 'class-transformer';
import { CspAdministrativeAreaCreateOrConnectWithoutFacilityInput } from './csp-administrative-area-create-or-connect-without-facility.input';
import { CspAdministrativeAreaCreateManyFacilityInputEnvelope } from './csp-administrative-area-create-many-facility-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspAdministrativeAreaWhereUniqueInput } from './csp-administrative-area-where-unique.input';

@InputType()
export class CspAdministrativeAreaUncheckedCreateNestedManyWithoutFacilityInput {

    @Field(() => [CspAdministrativeAreaCreateWithoutFacilityInput], {nullable:true})
    @Type(() => CspAdministrativeAreaCreateWithoutFacilityInput)
    create?: Array<CspAdministrativeAreaCreateWithoutFacilityInput>;

    @Field(() => [CspAdministrativeAreaCreateOrConnectWithoutFacilityInput], {nullable:true})
    @Type(() => CspAdministrativeAreaCreateOrConnectWithoutFacilityInput)
    connectOrCreate?: Array<CspAdministrativeAreaCreateOrConnectWithoutFacilityInput>;

    @Field(() => CspAdministrativeAreaCreateManyFacilityInputEnvelope, {nullable:true})
    @Type(() => CspAdministrativeAreaCreateManyFacilityInputEnvelope)
    createMany?: CspAdministrativeAreaCreateManyFacilityInputEnvelope;

    @Field(() => [CspAdministrativeAreaWhereUniqueInput], {nullable:true})
    @Type(() => CspAdministrativeAreaWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspAdministrativeAreaWhereUniqueInput, 'id' | 'facilityId_code'>>;
}
