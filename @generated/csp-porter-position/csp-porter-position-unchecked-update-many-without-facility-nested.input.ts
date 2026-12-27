import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterPositionCreateWithoutFacilityInput } from './csp-porter-position-create-without-facility.input';
import { Type } from 'class-transformer';
import { CspPorterPositionCreateOrConnectWithoutFacilityInput } from './csp-porter-position-create-or-connect-without-facility.input';
import { CspPorterPositionUpsertWithWhereUniqueWithoutFacilityInput } from './csp-porter-position-upsert-with-where-unique-without-facility.input';
import { CspPorterPositionCreateManyFacilityInputEnvelope } from './csp-porter-position-create-many-facility-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspPorterPositionWhereUniqueInput } from './csp-porter-position-where-unique.input';
import { CspPorterPositionUpdateWithWhereUniqueWithoutFacilityInput } from './csp-porter-position-update-with-where-unique-without-facility.input';
import { CspPorterPositionUpdateManyWithWhereWithoutFacilityInput } from './csp-porter-position-update-many-with-where-without-facility.input';
import { CspPorterPositionScalarWhereInput } from './csp-porter-position-scalar-where.input';

@InputType()
export class CspPorterPositionUncheckedUpdateManyWithoutFacilityNestedInput {

    @Field(() => [CspPorterPositionCreateWithoutFacilityInput], {nullable:true})
    @Type(() => CspPorterPositionCreateWithoutFacilityInput)
    create?: Array<CspPorterPositionCreateWithoutFacilityInput>;

    @Field(() => [CspPorterPositionCreateOrConnectWithoutFacilityInput], {nullable:true})
    @Type(() => CspPorterPositionCreateOrConnectWithoutFacilityInput)
    connectOrCreate?: Array<CspPorterPositionCreateOrConnectWithoutFacilityInput>;

    @Field(() => [CspPorterPositionUpsertWithWhereUniqueWithoutFacilityInput], {nullable:true})
    @Type(() => CspPorterPositionUpsertWithWhereUniqueWithoutFacilityInput)
    upsert?: Array<CspPorterPositionUpsertWithWhereUniqueWithoutFacilityInput>;

    @Field(() => CspPorterPositionCreateManyFacilityInputEnvelope, {nullable:true})
    @Type(() => CspPorterPositionCreateManyFacilityInputEnvelope)
    createMany?: CspPorterPositionCreateManyFacilityInputEnvelope;

    @Field(() => [CspPorterPositionWhereUniqueInput], {nullable:true})
    @Type(() => CspPorterPositionWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspPorterPositionWhereUniqueInput, 'id' | 'facilityId_code'>>;

    @Field(() => [CspPorterPositionWhereUniqueInput], {nullable:true})
    @Type(() => CspPorterPositionWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspPorterPositionWhereUniqueInput, 'id' | 'facilityId_code'>>;

    @Field(() => [CspPorterPositionWhereUniqueInput], {nullable:true})
    @Type(() => CspPorterPositionWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspPorterPositionWhereUniqueInput, 'id' | 'facilityId_code'>>;

    @Field(() => [CspPorterPositionWhereUniqueInput], {nullable:true})
    @Type(() => CspPorterPositionWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspPorterPositionWhereUniqueInput, 'id' | 'facilityId_code'>>;

    @Field(() => [CspPorterPositionUpdateWithWhereUniqueWithoutFacilityInput], {nullable:true})
    @Type(() => CspPorterPositionUpdateWithWhereUniqueWithoutFacilityInput)
    update?: Array<CspPorterPositionUpdateWithWhereUniqueWithoutFacilityInput>;

    @Field(() => [CspPorterPositionUpdateManyWithWhereWithoutFacilityInput], {nullable:true})
    @Type(() => CspPorterPositionUpdateManyWithWhereWithoutFacilityInput)
    updateMany?: Array<CspPorterPositionUpdateManyWithWhereWithoutFacilityInput>;

    @Field(() => [CspPorterPositionScalarWhereInput], {nullable:true})
    @Type(() => CspPorterPositionScalarWhereInput)
    deleteMany?: Array<CspPorterPositionScalarWhereInput>;
}
