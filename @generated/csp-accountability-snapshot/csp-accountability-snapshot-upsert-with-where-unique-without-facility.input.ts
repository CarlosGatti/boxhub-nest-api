import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspAccountabilitySnapshotWhereUniqueInput } from './csp-accountability-snapshot-where-unique.input';
import { Type } from 'class-transformer';
import { CspAccountabilitySnapshotUpdateWithoutFacilityInput } from './csp-accountability-snapshot-update-without-facility.input';
import { CspAccountabilitySnapshotCreateWithoutFacilityInput } from './csp-accountability-snapshot-create-without-facility.input';

@InputType()
export class CspAccountabilitySnapshotUpsertWithWhereUniqueWithoutFacilityInput {

    @Field(() => CspAccountabilitySnapshotWhereUniqueInput, {nullable:false})
    @Type(() => CspAccountabilitySnapshotWhereUniqueInput)
    where!: Prisma.AtLeast<CspAccountabilitySnapshotWhereUniqueInput, 'id'>;

    @Field(() => CspAccountabilitySnapshotUpdateWithoutFacilityInput, {nullable:false})
    @Type(() => CspAccountabilitySnapshotUpdateWithoutFacilityInput)
    update!: CspAccountabilitySnapshotUpdateWithoutFacilityInput;

    @Field(() => CspAccountabilitySnapshotCreateWithoutFacilityInput, {nullable:false})
    @Type(() => CspAccountabilitySnapshotCreateWithoutFacilityInput)
    create!: CspAccountabilitySnapshotCreateWithoutFacilityInput;
}
