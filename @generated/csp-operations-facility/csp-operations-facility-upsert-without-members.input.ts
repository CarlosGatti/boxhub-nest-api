import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsFacilityUpdateWithoutMembersInput } from './csp-operations-facility-update-without-members.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityCreateWithoutMembersInput } from './csp-operations-facility-create-without-members.input';
import { CspOperationsFacilityWhereInput } from './csp-operations-facility-where.input';

@InputType()
export class CspOperationsFacilityUpsertWithoutMembersInput {

    @Field(() => CspOperationsFacilityUpdateWithoutMembersInput, {nullable:false})
    @Type(() => CspOperationsFacilityUpdateWithoutMembersInput)
    update!: CspOperationsFacilityUpdateWithoutMembersInput;

    @Field(() => CspOperationsFacilityCreateWithoutMembersInput, {nullable:false})
    @Type(() => CspOperationsFacilityCreateWithoutMembersInput)
    create!: CspOperationsFacilityCreateWithoutMembersInput;

    @Field(() => CspOperationsFacilityWhereInput, {nullable:true})
    @Type(() => CspOperationsFacilityWhereInput)
    where?: CspOperationsFacilityWhereInput;
}
