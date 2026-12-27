import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsFacilityCreateWithoutDisplayProfilesInput } from './csp-operations-facility-create-without-display-profiles.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityCreateOrConnectWithoutDisplayProfilesInput } from './csp-operations-facility-create-or-connect-without-display-profiles.input';
import { Prisma } from '@prisma/client';
import { CspOperationsFacilityWhereUniqueInput } from './csp-operations-facility-where-unique.input';

@InputType()
export class CspOperationsFacilityCreateNestedOneWithoutDisplayProfilesInput {

    @Field(() => CspOperationsFacilityCreateWithoutDisplayProfilesInput, {nullable:true})
    @Type(() => CspOperationsFacilityCreateWithoutDisplayProfilesInput)
    create?: CspOperationsFacilityCreateWithoutDisplayProfilesInput;

    @Field(() => CspOperationsFacilityCreateOrConnectWithoutDisplayProfilesInput, {nullable:true})
    @Type(() => CspOperationsFacilityCreateOrConnectWithoutDisplayProfilesInput)
    connectOrCreate?: CspOperationsFacilityCreateOrConnectWithoutDisplayProfilesInput;

    @Field(() => CspOperationsFacilityWhereUniqueInput, {nullable:true})
    @Type(() => CspOperationsFacilityWhereUniqueInput)
    connect?: Prisma.AtLeast<CspOperationsFacilityWhereUniqueInput, 'id' | 'code' | 'scheduleUnitId'>;
}
