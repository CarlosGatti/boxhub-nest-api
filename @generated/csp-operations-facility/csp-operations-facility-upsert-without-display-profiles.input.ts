import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsFacilityUpdateWithoutDisplayProfilesInput } from './csp-operations-facility-update-without-display-profiles.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityCreateWithoutDisplayProfilesInput } from './csp-operations-facility-create-without-display-profiles.input';
import { CspOperationsFacilityWhereInput } from './csp-operations-facility-where.input';

@InputType()
export class CspOperationsFacilityUpsertWithoutDisplayProfilesInput {

    @Field(() => CspOperationsFacilityUpdateWithoutDisplayProfilesInput, {nullable:false})
    @Type(() => CspOperationsFacilityUpdateWithoutDisplayProfilesInput)
    update!: CspOperationsFacilityUpdateWithoutDisplayProfilesInput;

    @Field(() => CspOperationsFacilityCreateWithoutDisplayProfilesInput, {nullable:false})
    @Type(() => CspOperationsFacilityCreateWithoutDisplayProfilesInput)
    create!: CspOperationsFacilityCreateWithoutDisplayProfilesInput;

    @Field(() => CspOperationsFacilityWhereInput, {nullable:true})
    @Type(() => CspOperationsFacilityWhereInput)
    where?: CspOperationsFacilityWhereInput;
}
