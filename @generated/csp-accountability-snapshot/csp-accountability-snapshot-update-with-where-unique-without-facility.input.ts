import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspAccountabilitySnapshotWhereUniqueInput } from './csp-accountability-snapshot-where-unique.input';
import { Type } from 'class-transformer';
import { CspAccountabilitySnapshotUpdateWithoutFacilityInput } from './csp-accountability-snapshot-update-without-facility.input';

@InputType()
export class CspAccountabilitySnapshotUpdateWithWhereUniqueWithoutFacilityInput {

    @Field(() => CspAccountabilitySnapshotWhereUniqueInput, {nullable:false})
    @Type(() => CspAccountabilitySnapshotWhereUniqueInput)
    where!: Prisma.AtLeast<CspAccountabilitySnapshotWhereUniqueInput, 'id'>;

    @Field(() => CspAccountabilitySnapshotUpdateWithoutFacilityInput, {nullable:false})
    @Type(() => CspAccountabilitySnapshotUpdateWithoutFacilityInput)
    data!: CspAccountabilitySnapshotUpdateWithoutFacilityInput;
}
