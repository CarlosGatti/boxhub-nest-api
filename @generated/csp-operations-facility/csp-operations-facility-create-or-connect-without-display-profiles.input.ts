import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspOperationsFacilityWhereUniqueInput } from './csp-operations-facility-where-unique.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityCreateWithoutDisplayProfilesInput } from './csp-operations-facility-create-without-display-profiles.input';

@InputType()
export class CspOperationsFacilityCreateOrConnectWithoutDisplayProfilesInput {

    @Field(() => CspOperationsFacilityWhereUniqueInput, {nullable:false})
    @Type(() => CspOperationsFacilityWhereUniqueInput)
    where!: Prisma.AtLeast<CspOperationsFacilityWhereUniqueInput, 'id' | 'code' | 'scheduleUnitId'>;

    @Field(() => CspOperationsFacilityCreateWithoutDisplayProfilesInput, {nullable:false})
    @Type(() => CspOperationsFacilityCreateWithoutDisplayProfilesInput)
    create!: CspOperationsFacilityCreateWithoutDisplayProfilesInput;
}
