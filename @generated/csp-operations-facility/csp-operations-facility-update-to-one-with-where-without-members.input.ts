import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsFacilityWhereInput } from './csp-operations-facility-where.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityUpdateWithoutMembersInput } from './csp-operations-facility-update-without-members.input';

@InputType()
export class CspOperationsFacilityUpdateToOneWithWhereWithoutMembersInput {

    @Field(() => CspOperationsFacilityWhereInput, {nullable:true})
    @Type(() => CspOperationsFacilityWhereInput)
    where?: CspOperationsFacilityWhereInput;

    @Field(() => CspOperationsFacilityUpdateWithoutMembersInput, {nullable:false})
    @Type(() => CspOperationsFacilityUpdateWithoutMembersInput)
    data!: CspOperationsFacilityUpdateWithoutMembersInput;
}
