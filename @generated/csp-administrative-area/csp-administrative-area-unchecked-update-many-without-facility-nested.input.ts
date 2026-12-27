import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspAdministrativeAreaCreateWithoutFacilityInput } from './csp-administrative-area-create-without-facility.input';
import { Type } from 'class-transformer';
import { CspAdministrativeAreaCreateOrConnectWithoutFacilityInput } from './csp-administrative-area-create-or-connect-without-facility.input';
import { CspAdministrativeAreaUpsertWithWhereUniqueWithoutFacilityInput } from './csp-administrative-area-upsert-with-where-unique-without-facility.input';
import { CspAdministrativeAreaCreateManyFacilityInputEnvelope } from './csp-administrative-area-create-many-facility-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspAdministrativeAreaWhereUniqueInput } from './csp-administrative-area-where-unique.input';
import { CspAdministrativeAreaUpdateWithWhereUniqueWithoutFacilityInput } from './csp-administrative-area-update-with-where-unique-without-facility.input';
import { CspAdministrativeAreaUpdateManyWithWhereWithoutFacilityInput } from './csp-administrative-area-update-many-with-where-without-facility.input';
import { CspAdministrativeAreaScalarWhereInput } from './csp-administrative-area-scalar-where.input';

@InputType()
export class CspAdministrativeAreaUncheckedUpdateManyWithoutFacilityNestedInput {

    @Field(() => [CspAdministrativeAreaCreateWithoutFacilityInput], {nullable:true})
    @Type(() => CspAdministrativeAreaCreateWithoutFacilityInput)
    create?: Array<CspAdministrativeAreaCreateWithoutFacilityInput>;

    @Field(() => [CspAdministrativeAreaCreateOrConnectWithoutFacilityInput], {nullable:true})
    @Type(() => CspAdministrativeAreaCreateOrConnectWithoutFacilityInput)
    connectOrCreate?: Array<CspAdministrativeAreaCreateOrConnectWithoutFacilityInput>;

    @Field(() => [CspAdministrativeAreaUpsertWithWhereUniqueWithoutFacilityInput], {nullable:true})
    @Type(() => CspAdministrativeAreaUpsertWithWhereUniqueWithoutFacilityInput)
    upsert?: Array<CspAdministrativeAreaUpsertWithWhereUniqueWithoutFacilityInput>;

    @Field(() => CspAdministrativeAreaCreateManyFacilityInputEnvelope, {nullable:true})
    @Type(() => CspAdministrativeAreaCreateManyFacilityInputEnvelope)
    createMany?: CspAdministrativeAreaCreateManyFacilityInputEnvelope;

    @Field(() => [CspAdministrativeAreaWhereUniqueInput], {nullable:true})
    @Type(() => CspAdministrativeAreaWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspAdministrativeAreaWhereUniqueInput, 'id' | 'facilityId_code'>>;

    @Field(() => [CspAdministrativeAreaWhereUniqueInput], {nullable:true})
    @Type(() => CspAdministrativeAreaWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspAdministrativeAreaWhereUniqueInput, 'id' | 'facilityId_code'>>;

    @Field(() => [CspAdministrativeAreaWhereUniqueInput], {nullable:true})
    @Type(() => CspAdministrativeAreaWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspAdministrativeAreaWhereUniqueInput, 'id' | 'facilityId_code'>>;

    @Field(() => [CspAdministrativeAreaWhereUniqueInput], {nullable:true})
    @Type(() => CspAdministrativeAreaWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspAdministrativeAreaWhereUniqueInput, 'id' | 'facilityId_code'>>;

    @Field(() => [CspAdministrativeAreaUpdateWithWhereUniqueWithoutFacilityInput], {nullable:true})
    @Type(() => CspAdministrativeAreaUpdateWithWhereUniqueWithoutFacilityInput)
    update?: Array<CspAdministrativeAreaUpdateWithWhereUniqueWithoutFacilityInput>;

    @Field(() => [CspAdministrativeAreaUpdateManyWithWhereWithoutFacilityInput], {nullable:true})
    @Type(() => CspAdministrativeAreaUpdateManyWithWhereWithoutFacilityInput)
    updateMany?: Array<CspAdministrativeAreaUpdateManyWithWhereWithoutFacilityInput>;

    @Field(() => [CspAdministrativeAreaScalarWhereInput], {nullable:true})
    @Type(() => CspAdministrativeAreaScalarWhereInput)
    deleteMany?: Array<CspAdministrativeAreaScalarWhereInput>;
}
