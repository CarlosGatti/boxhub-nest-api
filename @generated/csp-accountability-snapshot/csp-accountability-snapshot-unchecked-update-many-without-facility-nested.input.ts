import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspAccountabilitySnapshotCreateWithoutFacilityInput } from './csp-accountability-snapshot-create-without-facility.input';
import { Type } from 'class-transformer';
import { CspAccountabilitySnapshotCreateOrConnectWithoutFacilityInput } from './csp-accountability-snapshot-create-or-connect-without-facility.input';
import { CspAccountabilitySnapshotUpsertWithWhereUniqueWithoutFacilityInput } from './csp-accountability-snapshot-upsert-with-where-unique-without-facility.input';
import { CspAccountabilitySnapshotCreateManyFacilityInputEnvelope } from './csp-accountability-snapshot-create-many-facility-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspAccountabilitySnapshotWhereUniqueInput } from './csp-accountability-snapshot-where-unique.input';
import { CspAccountabilitySnapshotUpdateWithWhereUniqueWithoutFacilityInput } from './csp-accountability-snapshot-update-with-where-unique-without-facility.input';
import { CspAccountabilitySnapshotUpdateManyWithWhereWithoutFacilityInput } from './csp-accountability-snapshot-update-many-with-where-without-facility.input';
import { CspAccountabilitySnapshotScalarWhereInput } from './csp-accountability-snapshot-scalar-where.input';

@InputType()
export class CspAccountabilitySnapshotUncheckedUpdateManyWithoutFacilityNestedInput {

    @Field(() => [CspAccountabilitySnapshotCreateWithoutFacilityInput], {nullable:true})
    @Type(() => CspAccountabilitySnapshotCreateWithoutFacilityInput)
    create?: Array<CspAccountabilitySnapshotCreateWithoutFacilityInput>;

    @Field(() => [CspAccountabilitySnapshotCreateOrConnectWithoutFacilityInput], {nullable:true})
    @Type(() => CspAccountabilitySnapshotCreateOrConnectWithoutFacilityInput)
    connectOrCreate?: Array<CspAccountabilitySnapshotCreateOrConnectWithoutFacilityInput>;

    @Field(() => [CspAccountabilitySnapshotUpsertWithWhereUniqueWithoutFacilityInput], {nullable:true})
    @Type(() => CspAccountabilitySnapshotUpsertWithWhereUniqueWithoutFacilityInput)
    upsert?: Array<CspAccountabilitySnapshotUpsertWithWhereUniqueWithoutFacilityInput>;

    @Field(() => CspAccountabilitySnapshotCreateManyFacilityInputEnvelope, {nullable:true})
    @Type(() => CspAccountabilitySnapshotCreateManyFacilityInputEnvelope)
    createMany?: CspAccountabilitySnapshotCreateManyFacilityInputEnvelope;

    @Field(() => [CspAccountabilitySnapshotWhereUniqueInput], {nullable:true})
    @Type(() => CspAccountabilitySnapshotWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspAccountabilitySnapshotWhereUniqueInput, 'id'>>;

    @Field(() => [CspAccountabilitySnapshotWhereUniqueInput], {nullable:true})
    @Type(() => CspAccountabilitySnapshotWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspAccountabilitySnapshotWhereUniqueInput, 'id'>>;

    @Field(() => [CspAccountabilitySnapshotWhereUniqueInput], {nullable:true})
    @Type(() => CspAccountabilitySnapshotWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspAccountabilitySnapshotWhereUniqueInput, 'id'>>;

    @Field(() => [CspAccountabilitySnapshotWhereUniqueInput], {nullable:true})
    @Type(() => CspAccountabilitySnapshotWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspAccountabilitySnapshotWhereUniqueInput, 'id'>>;

    @Field(() => [CspAccountabilitySnapshotUpdateWithWhereUniqueWithoutFacilityInput], {nullable:true})
    @Type(() => CspAccountabilitySnapshotUpdateWithWhereUniqueWithoutFacilityInput)
    update?: Array<CspAccountabilitySnapshotUpdateWithWhereUniqueWithoutFacilityInput>;

    @Field(() => [CspAccountabilitySnapshotUpdateManyWithWhereWithoutFacilityInput], {nullable:true})
    @Type(() => CspAccountabilitySnapshotUpdateManyWithWhereWithoutFacilityInput)
    updateMany?: Array<CspAccountabilitySnapshotUpdateManyWithWhereWithoutFacilityInput>;

    @Field(() => [CspAccountabilitySnapshotScalarWhereInput], {nullable:true})
    @Type(() => CspAccountabilitySnapshotScalarWhereInput)
    deleteMany?: Array<CspAccountabilitySnapshotScalarWhereInput>;
}
