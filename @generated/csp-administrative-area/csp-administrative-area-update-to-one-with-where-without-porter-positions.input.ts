import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspAdministrativeAreaWhereInput } from './csp-administrative-area-where.input';
import { Type } from 'class-transformer';
import { CspAdministrativeAreaUpdateWithoutPorterPositionsInput } from './csp-administrative-area-update-without-porter-positions.input';

@InputType()
export class CspAdministrativeAreaUpdateToOneWithWhereWithoutPorterPositionsInput {

    @Field(() => CspAdministrativeAreaWhereInput, {nullable:true})
    @Type(() => CspAdministrativeAreaWhereInput)
    where?: CspAdministrativeAreaWhereInput;

    @Field(() => CspAdministrativeAreaUpdateWithoutPorterPositionsInput, {nullable:false})
    @Type(() => CspAdministrativeAreaUpdateWithoutPorterPositionsInput)
    data!: CspAdministrativeAreaUpdateWithoutPorterPositionsInput;
}
