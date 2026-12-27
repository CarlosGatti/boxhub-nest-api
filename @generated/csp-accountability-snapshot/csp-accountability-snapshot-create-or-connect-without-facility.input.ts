import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspAccountabilitySnapshotWhereUniqueInput } from './csp-accountability-snapshot-where-unique.input';
import { Type } from 'class-transformer';
import { CspAccountabilitySnapshotCreateWithoutFacilityInput } from './csp-accountability-snapshot-create-without-facility.input';

@InputType()
export class CspAccountabilitySnapshotCreateOrConnectWithoutFacilityInput {

    @Field(() => CspAccountabilitySnapshotWhereUniqueInput, {nullable:false})
    @Type(() => CspAccountabilitySnapshotWhereUniqueInput)
    where!: Prisma.AtLeast<CspAccountabilitySnapshotWhereUniqueInput, 'id'>;

    @Field(() => CspAccountabilitySnapshotCreateWithoutFacilityInput, {nullable:false})
    @Type(() => CspAccountabilitySnapshotCreateWithoutFacilityInput)
    create!: CspAccountabilitySnapshotCreateWithoutFacilityInput;
}
