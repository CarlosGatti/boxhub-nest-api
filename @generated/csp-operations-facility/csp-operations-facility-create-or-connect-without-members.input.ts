import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspOperationsFacilityWhereUniqueInput } from './csp-operations-facility-where-unique.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityCreateWithoutMembersInput } from './csp-operations-facility-create-without-members.input';

@InputType()
export class CspOperationsFacilityCreateOrConnectWithoutMembersInput {

    @Field(() => CspOperationsFacilityWhereUniqueInput, {nullable:false})
    @Type(() => CspOperationsFacilityWhereUniqueInput)
    where!: Prisma.AtLeast<CspOperationsFacilityWhereUniqueInput, 'id' | 'code' | 'scheduleUnitId'>;

    @Field(() => CspOperationsFacilityCreateWithoutMembersInput, {nullable:false})
    @Type(() => CspOperationsFacilityCreateWithoutMembersInput)
    create!: CspOperationsFacilityCreateWithoutMembersInput;
}
