import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspAccountabilitySnapshotCreateWithoutFacilityInput } from './csp-accountability-snapshot-create-without-facility.input';
import { Type } from 'class-transformer';
import { CspAccountabilitySnapshotCreateOrConnectWithoutFacilityInput } from './csp-accountability-snapshot-create-or-connect-without-facility.input';
import { CspAccountabilitySnapshotCreateManyFacilityInputEnvelope } from './csp-accountability-snapshot-create-many-facility-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspAccountabilitySnapshotWhereUniqueInput } from './csp-accountability-snapshot-where-unique.input';

@InputType()
export class CspAccountabilitySnapshotUncheckedCreateNestedManyWithoutFacilityInput {

    @Field(() => [CspAccountabilitySnapshotCreateWithoutFacilityInput], {nullable:true})
    @Type(() => CspAccountabilitySnapshotCreateWithoutFacilityInput)
    create?: Array<CspAccountabilitySnapshotCreateWithoutFacilityInput>;

    @Field(() => [CspAccountabilitySnapshotCreateOrConnectWithoutFacilityInput], {nullable:true})
    @Type(() => CspAccountabilitySnapshotCreateOrConnectWithoutFacilityInput)
    connectOrCreate?: Array<CspAccountabilitySnapshotCreateOrConnectWithoutFacilityInput>;

    @Field(() => CspAccountabilitySnapshotCreateManyFacilityInputEnvelope, {nullable:true})
    @Type(() => CspAccountabilitySnapshotCreateManyFacilityInputEnvelope)
    createMany?: CspAccountabilitySnapshotCreateManyFacilityInputEnvelope;

    @Field(() => [CspAccountabilitySnapshotWhereUniqueInput], {nullable:true})
    @Type(() => CspAccountabilitySnapshotWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspAccountabilitySnapshotWhereUniqueInput, 'id'>>;
}
