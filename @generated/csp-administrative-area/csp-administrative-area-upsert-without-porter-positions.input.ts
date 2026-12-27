import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspAdministrativeAreaUpdateWithoutPorterPositionsInput } from './csp-administrative-area-update-without-porter-positions.input';
import { Type } from 'class-transformer';
import { CspAdministrativeAreaCreateWithoutPorterPositionsInput } from './csp-administrative-area-create-without-porter-positions.input';
import { CspAdministrativeAreaWhereInput } from './csp-administrative-area-where.input';

@InputType()
export class CspAdministrativeAreaUpsertWithoutPorterPositionsInput {

    @Field(() => CspAdministrativeAreaUpdateWithoutPorterPositionsInput, {nullable:false})
    @Type(() => CspAdministrativeAreaUpdateWithoutPorterPositionsInput)
    update!: CspAdministrativeAreaUpdateWithoutPorterPositionsInput;

    @Field(() => CspAdministrativeAreaCreateWithoutPorterPositionsInput, {nullable:false})
    @Type(() => CspAdministrativeAreaCreateWithoutPorterPositionsInput)
    create!: CspAdministrativeAreaCreateWithoutPorterPositionsInput;

    @Field(() => CspAdministrativeAreaWhereInput, {nullable:true})
    @Type(() => CspAdministrativeAreaWhereInput)
    where?: CspAdministrativeAreaWhereInput;
}
